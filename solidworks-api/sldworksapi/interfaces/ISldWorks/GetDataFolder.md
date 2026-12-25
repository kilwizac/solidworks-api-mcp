---
type: method
interface: ISldWorks
member: GetDataFolder
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, documents, ui]
---

# ISldWorks.GetDataFolder

Gets the data directory name currently used by SOLIDWORKS Design.

## Signature

```csharp
System.String GetDataFolder(System.Boolean BShowErrorMsg)
```

## Parameters

- `BShowErrorMsg` (System.Boolean): True to show any error messages in a dialog or false to avoid these dialogs (that is, data directory could not be found messages)

## Return Value

Data directory currently used by the SOLIDWORKS Design application

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ISldWorks.GetCurrentWorkingDirectory`
- `ISldWorks.SetCurrentWorkingDirectory`
- `ISldWorks.GetExecutablePath`
- `ISldWorks.GetSearchFolders`
