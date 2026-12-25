---
type: method
interface: ILibraryFeatureData
member: GetPlacementPlane
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [features]
---

# ILibraryFeatureData.GetPlacementPlane

Obsolete. Superseded by ILibraryFeatureData::GetPlacementPlane2.

## Signature

```csharp
System.Object GetPlacementPlane(out System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Placement type as defined in swSelectType_e

## Return Value

Face or plane

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)

## See Also

- `ILibraryFeatureData.SetPlacementPlane`
