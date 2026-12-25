---
type: method
interface: ISldWorks
member: GetCurrentLicenseType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetCurrentLicenseType

Gets the type of license for the current SOLIDWORKS Design session.

## Signature

```csharp
System.Int32 GetCurrentLicenseType()
```

## Return Value

Type of SOLIDWORKS Design license as defined in swLicenseType_e

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Get License Types of SOLIDWORKS (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_License_Types_of_SOLIDWORKS_Example_CSharp.htm)
- [Get License Types of SOLIDWORKS (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_License_Types_of_SOLIDWORKS_Example_VBNET.htm)
- [Get License Types of SOLIDWORKS (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_License_Types_of_SOLIDWORKS_Example_VB.htm)

## See Also

- `IModelDocExtension.GetLicenseType`
