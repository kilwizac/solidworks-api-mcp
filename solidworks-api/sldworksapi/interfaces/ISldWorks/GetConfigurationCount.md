---
type: method
interface: ISldWorks
member: GetConfigurationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [core, documents, ui]
---

# ISldWorks.GetConfigurationCount

Gets the number of configurations in the SOLIDWORKS document, whether the document is opened or closed.

## Signature

```csharp
System.Int32 GetConfigurationCount(System.String FilePathName)
```

## Parameters

- `FilePathName` (System.String): Path and file name for the SOLIDWORKS document

## Return Value

Number of configurations in SOLIDWORKS document

## Remarks

Call this method before calling ISldWorks::IGetConfigurationNames to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

## See Also

- `ISldWorks.GetConfigurationNames`
- `ISldWorks.IGetConfigurationNames`
- `ISldWorks.GetActiveConfigurationName`
- `IConfiguration`
- `IConfigurationManager`
