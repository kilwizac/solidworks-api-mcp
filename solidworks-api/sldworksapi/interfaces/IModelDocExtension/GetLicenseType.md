---
type: method
interface: IModelDocExtension
member: GetLicenseType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, ui]
---

# IModelDocExtension.GetLicenseType

Gets the type of SOLIDWORKS license used when the model was created.

## Signature

```csharp
System.Int32 GetLicenseType()
```

## Return Value

Type of SOLIDWORKS license as defined in swLicenseType_e

## Remarks

This method always returns 0 (swLicenseType_e.swLicenseType_Full) for files saved under any commercial SOLIDWORKS license.

To get the license type of this SOLIDWORKS installation, use ISldWorks::GetCurrentLicenseType.

## Examples

- [Get License Type of SOLIDWORKS (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_License_Types_of_SOLIDWORKS_Example_CSharp.htm)
- [Get License Type of SOLIDWORKS (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_License_Types_of_SOLIDWORKS_Example_VBNET.htm)
- [Get License Type of SOLIDWORKS (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_License_Types_of_SOLIDWORKS_Example_VB.htm)
