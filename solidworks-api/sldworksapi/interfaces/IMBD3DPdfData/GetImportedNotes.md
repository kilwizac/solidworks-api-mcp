---
type: method
interface: IMBD3DPdfData
member: GetImportedNotes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [file-io, ui]
---

# IMBD3DPdfData.GetImportedNotes

Gets the imported note names from the theme of this MBD3DPdfData.

## Signature

```csharp
System.Object GetImportedNotes()
```

## Return Value

Array of imported note names

## Remarks

Before calling this method, you need to use IMBD3DPdfData::ThemeName to set the theme of this MBD3DPdfData.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See the IMBD3DPdfData::SetImportedNote example.
