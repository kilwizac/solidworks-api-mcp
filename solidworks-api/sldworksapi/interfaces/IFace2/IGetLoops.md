---
type: method
interface: IFace2
member: IGetLoops
returns: Loop2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IFace2.IGetLoops

Gets all of the loops on this face.

## Signature

```csharp
Loop2 IGetLoops(System.Int32 NumberOfLoops)
```

## Parameters

- `NumberOfLoops` (System.Int32): Number of loops on the face

## Return Value

- in-process, unmanaged C++: Pointer to an array of all of the loops on the face (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IFace2::GetLoopCount to get NumberOfLoops.

If a face has one or more holes on it, then this method gets a loop for the face and a loop for every hole on the face.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IFace2.GetLoops`
- `IFace2.GetFirstLoop`
- `IFace2.IGetFirstLoop`
- `ILoop2.GetNext`
- `ILoop2.IGetNext`
