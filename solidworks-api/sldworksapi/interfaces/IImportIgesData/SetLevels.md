---
type: method
interface: IImportIgesData
member: SetLevels
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP3
categories: [documents, file-io]
---

# IImportIgesData.SetLevels

Sets the levels-related information for importing and IGES file.

## Signature

```csharp
System.Boolean SetLevels(System.Boolean All, System.Object Only)
```

## Parameters

- `All` (System.Boolean): True to process all IGES levels, false to not
- `Only` (System.Object): If All is false, then specify either a long or integer, or an array of longs or integers, indicating the levels to process

## Return Value

True if the levels-related information is set, false if not

## Availability

SOLIDWORKS 2005 SP3, Revision Number 13.3

## Examples

- [Specify IGES Levels and Values, Then Import IGES File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_CSharp.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values_Then_Import_IGES_File_Example_VBNET.htm)
- [Specify IGES Levels and Values, Then Import IGES File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Specify_IGES_Levels_and_Values,_Then_Import_IGES_File_Example_VB.htm)

## See Also

- `IImportIgesData.IncludeAllLevels`
- `IImportIgesData.IncludeOnlyLevels`
- `IImportIgesData.ProcessByLevel`
