---
type: interface
interface: IImportStepData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, file-io]
---

# IImportStepData

Allows you to specify values when importing STEP data.

## Remarks

1. Use ISldWorks::GetImportFileData to get an IImportStepData interface pointer.
  2. Use IImportStepData::MapConfigurationData to specify how to map configuration data.
  3. Use ISldWorks::LoadFile4 to load the file.

When IImportStepData is initialized, the current default environment setting, swImportStepConfigData, initializes IImportStepData::MapConfigurationData unless you explicitly set IImportStepData::MapConfigurationData. Then the IImportStepData::MapConfigurationData setting overrides swImportStepConfigData for this import only.

## Examples

- [Import STEP File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_CSharp.htm)
- [Import STEP File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VBNET.htm)
- [Import STEP File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VB.htm)

## Accessors

- `ISldWorks.GetImportFileData`
