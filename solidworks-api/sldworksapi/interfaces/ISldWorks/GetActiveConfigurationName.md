---
type: method
interface: ISldWorks
member: GetActiveConfigurationName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetActiveConfigurationName

Gets the name of the active configuration in the specified SOLIDWORKS document.

## Signature

```csharp
System.String GetActiveConfigurationName(System.String FilePathName)
```

## Parameters

- `FilePathName` (System.String): Path for the SOLIDWORKS document

## Return Value

Name of the active configuration

## Remarks

The SOLIDWORKS document does not need to be open. The configuration that was active when the SOLIDWORKS document was closed is returned. If the SOLIDWORKS document is open, then the name of the active configuration is returned.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Name of Active Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Name_of_Active_Configuration_Example_VB.htm)

## See Also

- `ISldWorks.GetConfigurationCount`
- `ISldWorks.GetConfigurationNames`
- `ISldWorks.IGetConfigurationNames`
- `IModelDoc2.IGetConfigurationNames`
- `IModelDoc2.GetConfigurationNames`
- `IConfiguration.Name`
