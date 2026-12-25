---
type: method
interface: IMacroFeatureData
member: IGetEditBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IMacroFeatureData.IGetEditBodies

Gets the bodies to be modified by this macro feature.

## Signature

```csharp
void IGetEditBodies(System.Int32 BodiesCount, out Body2 PBodies)
```

## Parameters

- `BodiesCount` (System.Int32): Number of bodies to be modified by this macro feature
- `PBodies` (Body2):

  - in-process, unmanaged C++: Pointer to an array of bodies to be modified by this macro feature

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMacroFeatureData::GetEditBodiesCount to determine the size the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IMacroFeatureData.ISetEditBodies`
- `IMacroFeatureData.EditBodies`
- `IMacroFeatureData.EnableMultiBodyConsume`
