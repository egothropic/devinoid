/* detmod — det(I - z*M) mod p by interpolation.
 * Usage: detmod <edges.txt> <nnodes> <pack> <prime> <npts>
 *   edges.txt: space-separated packed edges, packed = i*pack + j*(pack/100) + d
 *   (we use pack=384 for the 48-block [i*384+j*8+d], pack=6500 for the
 *    650-block [i*6500+j*10+d]; multiplier for j is pack/48 or pack/650
 *    passed as arg? simpler: pack encoding i*PM+j*PJ+d, d<PJ)
 * Actually: read "PM PJ" from argv too.
 * Output: coefficients mod p, low-endian, one per line.            */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

static uint32_t n, pm, pj, P;
static uint64_t *A;   /* n x n mod p */

/* Gaussian elimination det mod p (p < 2^31, products fit u64) */
static uint64_t detmod(int z){
  memset(A,0,(size_t)n*n*8);
  for(uint32_t i=0;i<n;i++) A[(size_t)i*n+i]=1;
  /* edges added below by caller */
  return 0;
}

static uint64_t *edges; static uint32_t ne;
static uint64_t pw[16];

static uint64_t det_at(uint64_t z){
  memset(A,0,(size_t)n*n*8);
  for(uint32_t i=0;i<n;i++) A[(size_t)i*n+i]=1;
  pw[0]=1; for(int k=1;k<16;k++) pw[k]=pw[k-1]*z%P;
  for(uint32_t e=0;e<ne;e++){
    uint64_t v=edges[e];
    uint32_t i=v/pm, j=(v%pm)/pj, d=v%pj;
    uint64_t *a=&A[(size_t)i*n+j];
    *a = (*a + P - pw[d]) % P;
  }
  /* elimination */
  uint64_t det=1;
  for(uint32_t k=0;k<n;k++){
    /* find pivot */
    uint32_t piv=k;
    while(piv<n && A[(size_t)piv*n+k]==0) piv++;
    if(piv==n) return 0;
    if(piv!=k){ for(uint32_t j=k;j<n;j++){uint64_t t=A[(size_t)k*n+j];A[(size_t)k*n+j]=A[(size_t)piv*n+j];A[(size_t)piv*n+j]=t;} det=P-det; }
    uint64_t pv=A[(size_t)k*n+k];
    det=det*pv%P;
    /* inverse of pv */
    int64_t t=0,nt=1,r=P,nr=pv;
    while(nr){int64_t q2=r/nr;int64_t u=t-q2*nt;t=nt;nt=u;u=r-q2*nr;r=nr;nr=u;}
    if(t<0)t+=P;
    uint64_t inv=t;
    /* proper: row_i -= f * row_k */
    for(uint32_t i=k+1;i<n;i++){
      uint64_t f=A[(size_t)i*n+k]*inv%P;
      if(!f) continue;
      for(uint32_t j=k;j<n;j++){
        uint64_t v=A[(size_t)i*n+j]+P-f*A[(size_t)k*n+j]%P;
        A[(size_t)i*n+j]=v%P;
      }
    }
  }
  return det;
}

int main(int argc,char**argv){
  if(argc<7){fprintf(stderr,"usage: detmod edges.txt n pm pj prime npts\n");return 1;}
  FILE*f=fopen(argv[1],"r"); if(!f){perror("edges");return 1;}
  n=atoi(argv[2]); pm=atoi(argv[3]); pj=atoi(argv[4]);
  P=(uint32_t)strtoul(argv[5],0,10);
  int npts=atoi(argv[6]);
  edges=malloc(sizeof(uint64_t)*1<<22);
  ne=0; while(fscanf(f,"%lu",&edges[ne])==1) ne++;
  fclose(f);
  A=malloc((size_t)n*n*8);
  uint64_t *det=malloc(npts*8), *cf=malloc(npts*8);
  for(int z=0;z<npts;z++) det[z]=det_at(z);
  /* Lagrange at integer points 0..npts-1: Newton forward differences */
  memcpy(cf,det,npts*8);
  /* coefficients of Newton basis -> standard via finite differences:
     c_k = Delta^k f(0)/k! evaluated; then convert to monomial basis by
     expansion.  Simplest correct: solve Vandermonde mod p by Gaussian
     elim on the npts x npts system x_i = z^i (i=0..npts-1).  Vandermonde
     is invertible mod p for distinct z mod p (p > npts). */
  uint64_t *V=malloc((size_t)npts*npts*8);
  for(int i=0;i<npts;i++){V[(size_t)i*npts]=1;
    for(int j=1;j<npts;j++) V[(size_t)i*npts+j]=V[(size_t)i*npts+j-1]*i%P;}
  /* solve V^T c = det  (V[i][j] = i^j, det[i] = f(i)) */
  for(int k=0;k<npts;k++){
    int piv=k; while(piv<npts && V[(size_t)piv*npts+k]==0) piv++;
    if(piv!=k){for(int j=0;j<npts;j++){uint64_t t=V[(size_t)k*npts+j];V[(size_t)k*npts+j]=V[(size_t)piv*npts+j];V[(size_t)piv*npts+j]=t;}
      uint64_t t=det[k];det[k]=det[piv];det[piv]=t;}
    uint64_t pv=V[(size_t)k*npts+k];
    int64_t t=0,nt=1,r=P,nr=pv;
    while(nr){int64_t q2=r/nr;int64_t u=t-q2*nt;t=nt;nt=u;u=r-q2*nr;r=nr;nr=u;}
    if(t<0)t+=P;
    for(int i=k+1;i<npts;i++){
      uint64_t fa=V[(size_t)i*npts+k]*t%P; if(!fa)continue;
      for(int j=k;j<npts;j++){uint64_t v=V[(size_t)i*npts+j]+P-fa*V[(size_t)k*npts+j]%P;V[(size_t)i*npts+j]=v%P;}
      det[i]=(det[i]+P-fa*det[k]%P)%P;
    }
  }
  for(int i=npts-1;i>=0;i--){
    for(int j=i+1;j<npts;j++) det[i]=(det[i]+P-det[j]*V[(size_t)i*npts+j]%P)%P;
    uint64_t pv=V[(size_t)i*npts+i];
    int64_t t=0,nt=1,r=P,nr=pv;
    while(nr){int64_t q2=r/nr;int64_t u=t-q2*nt;t=nt;nt=u;u=r-q2*nr;r=nr;nr=u;}
    if(t<0)t+=P;
    det[i]=det[i]*t%P;
  }
  for(int i=0;i<npts;i++) printf("%lu\n",det[i]);
  return 0;
}
