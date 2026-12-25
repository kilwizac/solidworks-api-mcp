---
type: method
interface: ILoop2
member: IGetVertices
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [documents]
---

# ILoop2.IGetVertices

Gets the vertices in this loop.

## Signature

```csharp
void IGetVertices(System.Int32 NumVertices, ref Vertex Vertices)
```

The help page gives `Vertices` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `NumVertices` (System.Int32): Number of vertices in this loop
- `Vertices` (Vertex):

  - in-process, unmanaged C++: Pointer to an array of vertices for this loop

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number

## See Also

- `ILoop2.GetVertexCount`
- `ILoop2.GetVertices`
