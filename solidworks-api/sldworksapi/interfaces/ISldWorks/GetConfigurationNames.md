---
type: method
interface: ISldWorks
member: GetConfigurationNames
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [core, documents, ui]
---

# ISldWorks.GetConfigurationNames

Gets the names of the configuration in this SOLIDWORKS Design document, whether the document is opened or closed.

## Signature

```csharp
System.Object GetConfigurationNames(System.String FilePathName)
```

## Parameters

- `FilePathName` (System.String): Path and file name for the SOLIDWORKS Design document

## Return Value

Array of strings containing the names of the configurations in this SOLIDWORKS Design document

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `ISldWorks.GetActiveConfigurationName`
- `ISldWorks.GetConfigurationCount`
- `ISldWorks.IGetConfigurationNames`
- `IModelDoc2.GetConfigurationNames`
- `IModelDoc2.IGetConfigurationNames`
- `IConfiguration`
- `IConfigurationManager`
