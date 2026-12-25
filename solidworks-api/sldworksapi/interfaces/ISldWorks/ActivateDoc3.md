---
type: method
interface: ISldWorks
member: ActivateDoc3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [core, documents, ui]
---

# ISldWorks.ActivateDoc3

Activates a loaded document and rebuilds it as specified.

## Signature

```csharp
System.Object ActivateDoc3(System.String Name, System.Boolean UseUserPreferences, System.Int32 Option, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Name` (System.String): Name of the loaded document to activate (see Remarks)
- `UseUserPreferences` (System.Boolean): True to rebuild as per the swRebuildOnActivation system option; false to rebuild as per Option
- `Option` (System.Int32): Rebuild option as defined in swRebuildOnActivation_e (see Remarks)
- `Errors` (System.Int32):

  Status of the activate operation as defined in swActivateDocError_e; if
  no errors or warnings are encountered, then this value is 0 (see Remarks)

## Return Value

Model document

## Remarks

This method brings the document specified in Name to the foreground of SOLIDWORKS and returns a pointer to the document.

If you do not specify a file extension in Name, the document activated is based on its filename without the file extension. This can cause problems if you have loaded two different document types with the same name (e.g., 12345.sldprt and 12345.sldasm). To avoid this problem, specify the file extension in Name or check the document type after it is activated using IModelDoc2::GetType.

If the document needs a rebuild upon activation, and you have specified Option with swRebuildOnActivation_e.swDontRebuildActiveDoc, then the activated document is not rebuilt, and Errors contains swActivateDocError_e.swDocNeedsRebuildWarning. You can then rebuild the document using IModelDoc2::EditRebuild3.

If the document needs a rebuild upon activation, and you have specified Option with swRebuildOnActivation_e.swUserDecision, then a dialog displays asking whether to rebuild the document.

| If the user answers... | Then the activated document is... |
|---|---|
| No | Not rebuilt, and Errors contains swActivateDocError_e.swDocNeedsRebuildWarning |
| Yes | Rebuilt immediately |

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Rebuild Document on Activation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_Document_on_Activation_Example_VB.htm)
- [Rebuild Document on Activation (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_Document_on_Activation_Example_VBNET.htm)
- [Rebuild Document on Activation (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_Document_on_Activation_Example_CSharp.htm)

## See Also

- `ISldWorks.IActivateDoc3`
- `ISldWorks.ActiveDoc`
- `ISldWorks.IActiveDoc2`
- `ISldWorks.CloseAllDocuments`
- `ISldWorks.CloseDoc`
- `ISldWorks.CloseAndReopen`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.GetOpenFileName`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.LoadFile4`
- `ISldWorks.OpenDoc7`
