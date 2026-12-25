---
type: method
interface: IModelDoc2
member: SetSaveAsFileName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.SetSaveAsFileName

Sets the Save As filename from within the FileSaveAsNotify2 event handlers, thereby, bypassing the Save As dialog.

## Signature

```csharp
void SetSaveAsFileName(System.String FileName)
```

## Parameters

- `FileName` (System.String): Save As filename

## Remarks

Use this method from within the FileSaveAsNotify2 event handler. When setting the Save As filename using this method, S_false should be returned from the FileSaveAsNotify2 event handler. See DAssemblyDocEvents FileSaveAsNotify2, DDrawingDocEvents FileSaveAsNotify2, and DPartDocEvents FileSaveAsNotify2 notifications.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDocExtension.SaveAs`
