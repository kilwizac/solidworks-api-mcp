---
type: method
interface: ISldWorks
member: SetPromptFilename
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.SetPromptFilename

Obsolete. Superseded by ISldWorks::SetPromptFilename2.

## Signature

```csharp
void SetPromptFilename(System.String FileName)
```

## Parameters

- `FileName` (System.String): Filename

## Remarks

The filename specified is only used if the SOLIDWORKS events PromptForFileNameNotify or ReferencedFilePreNotify returns S_FALSE. This implies that you cannot specify an initial filename for SOLIDWORKS to use in the standard dialog. Instead, you must provide your own file dialog and return the filename after the user selects it.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.LoadFile4`
- `ISldWorks.OpenDoc6`
- `ISldWorks.SetMultipleFilenamesPrompt`
- `ISldWorks.SetNewFilename`
