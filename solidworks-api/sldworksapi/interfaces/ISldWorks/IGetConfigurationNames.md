---
type: method
interface: ISldWorks
member: IGetConfigurationNames
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [core, documents, ui]
---

# ISldWorks.IGetConfigurationNames

Gets the names of the configuration in this SOLIDWORKS document, whether the document is opened or closed.

## Signature

```csharp
System.String IGetConfigurationNames(System.String FilePathName, System.Int32 Count)
```

## Parameters

- `FilePathName` (System.String): Path and file name for the SOLIDWORKS document
- `Count` (System.Int32): Number of configurations

## Return Value

- in-process, unmanaged C++: Pointer to an array of strings containing the names of the configurations in this SOLIDWORKS document

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISldWorks::GetConfigurationCount to get the value for Count.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## See Also

- `ISldWorks.GetActiveConfigurationName`
- `ISldWorks.GetConfigurationNames`
- `IModelDoc2.GetConfigurationNames`
- `IModelDoc2.IGetConfigurationNames`
- `IConfiguration`
- `IConfigurationManager`
