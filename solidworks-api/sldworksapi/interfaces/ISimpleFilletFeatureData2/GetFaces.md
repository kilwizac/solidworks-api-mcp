---
type: method
interface: ISimpleFilletFeatureData2
member: GetFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.GetFaces

Gets the faces on which to create a simple fillet.

## Signature

```csharp
System.Object GetFaces(System.Int32 WhichFaceList)
```

## Parameters

- `WhichFaceList` (System.Int32): Face as defined in swSimpleFilletWhichFaces_e

## Return Value

Array of faces

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.GetFaceCount`
- `ISimpleFilletFeatureData2.IGetFaces`
- `ISimpleFilletFeatureData2.ISetFaces`
- `ISimpleFilletFeatureData2.SetFaces`
