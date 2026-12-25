---
type: method
interface: ILibraryFeatureData
member: GetPlacementPlane2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP1
categories: [features]
---

# ILibraryFeatureData.GetPlacementPlane2

Gets the face or plane on which the library feature was placed.

## Signature

```csharp
System.Object GetPlacementPlane2(System.Int32 Scope, out System.Int32 Type)
```

## Parameters

- `Scope` (System.Int32): Placement scope as defined in swLibFeatureData_e
- `Type` (System.Int32): Placement type as defined in swSelectType_e

## Return Value

Face or plane

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2010 SP1, Revision Number 18.1

## Examples

- [Get Library Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VB.htm)
- [Get Library Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_VBNET.htm)
- [Get Library Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Library_Feature_Data_Example_CSharp.htm)

## See Also

- `ILibraryFeatureData.SetPlacementPlane`
