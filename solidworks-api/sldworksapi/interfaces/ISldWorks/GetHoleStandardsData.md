---
type: method
interface: ISldWorks
member: GetHoleStandardsData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetHoleStandardsData

Gets the hole standards for the specified hole type.

## Signature

```csharp
System.Object GetHoleStandardsData(System.Int32 HoleTypeID)
```

## Parameters

- `HoleTypeID` (System.Int32): Hole Wizard hole type as defined in swWzdGeneralHoleTypes_e

## Return Value

IHoleStandardsData; null if HoleTypeID is 5 (swWzdLegacy)

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Get Hole Standards Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Wizard_Hole_Standards_Data_Example_VB.htm)
- [Get Hole Standards Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Wizard_Hole_Standards_Data_Example_CSharp.htm)

## See Also

- `IHoleDataTable`
