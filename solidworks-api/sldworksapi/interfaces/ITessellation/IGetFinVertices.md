---
type: method
interface: ITessellation
member: IGetFinVertices
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# ITessellation.IGetFinVertices

Gets the IDs of the two vertices that correspond to a fin.

## Signature

```csharp
System.Int32 IGetFinVertices(System.Int32 FinId)
```

## Parameters

- `FinId` (System.Int32): Fin ID of the fin from which you want to return the vertices

## Return Value

- in-process, unmanaged C++: Pointer to an array of two longs or integers describing the vertices IDs of a fin

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2001 FCS, Revision Numbe 9.0

## See Also

- `ITessellation.GetFinVertices`
