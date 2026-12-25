---
type: method
interface: IFace2
member: RemoveInnerLoops
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.RemoveInnerLoops

Removes the inner loops on this face if the face is from a sheet (surface) body.

## Signature

```csharp
System.Object RemoveInnerLoops(System.Int32 NumOfLoops, System.Object InnerLoopsIn)
```

## Parameters

- `NumOfLoops` (System.Int32): Number of loops to remove
- `InnerLoopsIn` (System.Object): Array of the inner loops to remove

## Return Value

Resulting face

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.IRemoveInnerLoops`
- `IFace2.EnumLoops`
- `IFace2.GetFirstLoop`
- `IFace2.GetLoopCount`
- `IFace2.IGetFirstLoop`
