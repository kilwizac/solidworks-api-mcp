---
type: method
interface: ISldWorks
member: GetOpenFileName2
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetOpenFileName2

Prompts the user for the name of the file to open.

## Signature

```csharp
System.String GetOpenFileName2(System.String DialogTitle, System.String InitialFileName, System.String FileFilter, out System.Int32 OpenOptions, out System.String ConfigName, out System.String DisplayName, out System.String DisplayStateName)
```

## Parameters

- `DialogTitle` (System.String): Title of the dialog
- `InitialFileName` (System.String): Path and file name of the file to open
- `FileFilter` (System.String): File name extension of the file to open
- `OpenOptions` (System.Int32): Open options as defined by swGetOpenFileNameOptions_e
- `ConfigName` (System.String): Name of configuration of InitialFileName; comma-separated list of sheet names beginning with active sheet if OpenOptions is swGetOpenFileNameOptions_e.swGetOpenFileNameOptions_SelectedSheets
- `DisplayName` (System.String): Recommended name to use for opened file
- `DisplayStateName` (System.String): Selected display state name

## Return Value

Path and file name of the file to open

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

- [Open File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_File_Example_VB.htm)
