---
type: method
interface: IFace2
member: GetLoops
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IFace2.GetLoops

Gets all of the loops on this face.

## Signature

```csharp
System.Object GetLoops()
```

## Return Value

Array of all of the loops on the face (see Remarks)

## Remarks

If a face has one or more holes on it, then this method gets the one loop for the face and a loop for every hole on the face.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IFace2.IGetLoops`
- `IFace2.IGetFirstLoop`
- `IFace2.GetFirstLoop`
- `IFace2.GetLoopCount`
- `ILoop2.GetNext`
- `ILoop2.IGetNext`
