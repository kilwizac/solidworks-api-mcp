---
type: method
interface: IFace2
member: IRemoveInnerLoops
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IRemoveInnerLoops

Removes the inner loops on this face if the face is from a sheet (surface) body.

## Signature

```csharp
Face2 IRemoveInnerLoops(System.Int32 NumOfLoops, ref Loop2 InnerLoopsIn)
```

## Parameters

- `NumOfLoops` (System.Int32): Number of loops to remove
- `InnerLoopsIn` (Loop2): Pointer to an array of the inner loops to be removed

## Return Value

Pointer to the resulting face

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.RemoveInnerLoops`
- `IFace2.EnumLoops`
- `IFace2.GetFirstLoop`
- `IFace2.GetLoopCount`
- `IFace2.IGetFirstLoop`
