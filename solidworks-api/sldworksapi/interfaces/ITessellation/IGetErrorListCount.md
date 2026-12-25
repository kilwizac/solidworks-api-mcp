---
type: method
interface: ITessellation
member: IGetErrorListCount
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# ITessellation.IGetErrorListCount

Gets number of tessellation errors by error type.

## Signature

```csharp
void IGetErrorListCount(out System.Int32 FaceErrArrayCount, out System.Int32 FacetErrArrayCount, out System.Int32 VertexPointErrArrayCount, out System.Int32 VertexNormalErrArrayCount, out System.Int32 VertexParamsErrArrayCount)
```

## Parameters

- `FaceErrArrayCount` (System.Int32): Number of face errors
- `FacetErrArrayCount` (System.Int32): Number of facet errors
- `VertexPointErrArrayCount` (System.Int32): Number of vertex point errors
- `VertexNormalErrArrayCount` (System.Int32): Number of vertex point errors
- `VertexParamsErrArrayCount` (System.Int32): Number of vertex parameter errors

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ITessellation.IGetErrorList2`
- `ITessellation.GetErrorList`
- `ITessellation.NeedErrorList`
