---
type: method
interface: ISldWorks
member: GetDocumentTemplate
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP4
categories: [core, documents, ui]
---

# ISldWorks.GetDocumentTemplate

Gets the name of document template that can be used in ISldWorks::NewDocument or ISldWorks::INewDocument2.

## Signature

```csharp
System.String GetDocumentTemplate(System.Int32 Mode, System.String TemplateName, System.Int32 PaperSize, System.Double Width, System.Double Height)
```

## Parameters

- `Mode` (System.Int32): Document type as defined in swDocumentTypes_e (see Remarks)
- `TemplateName` (System.String): Name of custom template including full directory path
- `PaperSize` (System.Int32): Size of paper as defined in swDwgPaperSizes_e
- `Width` (System.Double): Width of paper; used only when paperSize is swDwgPapersUserDefined
- `Height` (System.Double): Height of paper; used only when paperSize is swDwgPapersUserDefined

## Return Value

Name of the selected document template

## Remarks

| If type is... | Then... |
|---|---|
| swDocPART or swDocASSEMBLY | Remaining arguments are not used. |
| swDocDRAWING | Remaining arguments are used to determine which drawing template to use. |

## Availability

SOLIDWORKS 2001Plus SP4, Revision Number 10.4

## Examples

- [Get Locations and Names of Document Templates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Locations_and_Names_of_Document_Templates_Example_VB.htm)

## See Also

- `ISldWorks.GetTemplateSizes`
- `ISldWorks.IGetTemplateSizes`
- `ISldWorks.PreSelectDwgTemplateSize`
