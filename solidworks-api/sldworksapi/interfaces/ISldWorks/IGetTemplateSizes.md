---
type: method
interface: ISldWorks
member: IGetTemplateSizes
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, documents, ui]
---

# ISldWorks.IGetTemplateSizes

Gets the sheet properties from a template document.

## Signature

```csharp
System.Boolean IGetTemplateSizes(System.String FileName, out System.Int32 PaperSize, out System.Double Width, out System.Double Height)
```

## Parameters

- `FileName` (System.String): Name of template with full directory path
- `PaperSize` (System.Int32): Paper size as defined in swDwgPaperSizes_e
- `Width` (System.Double): Custom paper width if PaperSize is set to swDwgPapersUserDefined
- `Height` (System.Double): Custom paper height if PaperSize is set to swDwgPapersUserDefined

## Return Value

True if the operation is successful, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ISldWorks.GetTemplateSizes`
- `ISldWorks.GetDocumentTemplate`
- `ISldWorks.PreSelectDwgTemplateSize`
