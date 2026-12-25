---
type: method
interface: IModelDoc2
member: GetUserPreferenceStringValue
returns: System.String
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetUserPreferenceStringValue

Obsolete. Superseded by IModelDocExtension::GetUserPreferenceString.

## Signature

```csharp
System.String GetUserPreferenceStringValue(System.Int32 UserPreference)
```

## Parameters

- `UserPreference` (System.Int32): Value as defined in swUserPreferenceStringValue_e

## Return Value

String value of UserPreference

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Transform of Coordinate System (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transform_of_Coordinate_System_Example_VB.NET.htm)
- [Get Coordinate System Transform (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Coordinate_System_Transform_Example_VB.htm)
- [Save Rollbacked Part as Parasolid File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Roll_Backed_Part_as_Parasolid_File_Example_VB.htm)
