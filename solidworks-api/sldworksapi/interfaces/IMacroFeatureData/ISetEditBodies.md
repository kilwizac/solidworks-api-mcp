---
type: method
interface: IMacroFeatureData
member: ISetEditBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IMacroFeatureData.ISetEditBodies

Sets the bodies to be modified by this macro feature.

## Signature

```csharp
void ISetEditBodies(System.Int32 BodiesCount, ref Body2 PBodies)
```

## Parameters

- `BodiesCount` (System.Int32): Number of bodies to be modified by this macro feature
- `PBodies` (Body2):

  - in-process, unmanaged C++: Pointer to an array of bodies to be modified by this macro feature

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IMacroFeatureData.IGetEditBodies`
- `IMacroFeatureData.EditBodies`
