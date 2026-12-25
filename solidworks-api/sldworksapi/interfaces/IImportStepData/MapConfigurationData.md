---
type: property
interface: IImportStepData
member: MapConfigurationData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, file-io]
readonly: false
---

# IImportStepData.MapConfigurationData

Gets or sets whether to import the STEP file configuration data plus geometric data or geometric data only.

## Signature

```csharp
System.Boolean MapConfigurationData {get; set;}
```

## Return Value

True to import the STEP file configuration data plus geometric data, false to import geometric data only

## Remarks

If this property is not set, then the current default environment setting, swImportStepConfigData, is used. If this property is set, its setting overrides the swImportStepConfigData setting for this import only.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Import STEP File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_CSharp.htm)
- [Import STEP File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VBNET.htm)
- [Import STEP File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VB.htm)
