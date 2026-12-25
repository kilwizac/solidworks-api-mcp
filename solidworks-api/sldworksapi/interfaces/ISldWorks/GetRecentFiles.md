---
type: method
interface: ISldWorks
member: GetRecentFiles
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetRecentFiles

Gets a list of the most recently used files.

## Signature

```csharp
System.Object GetRecentFiles()
```

## Return Value

List of most recently used files (see Remarks)

## Remarks

The list is returned in pairs of files. For each pair, the first item is the fully qualified path to the file. The second item is just the filename, as it appears in the most recent used list in the SOLIDWORKS File menu.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Example on the help page of ISldWorks.GetRecentFiles](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~GetRecentFiles.html)
