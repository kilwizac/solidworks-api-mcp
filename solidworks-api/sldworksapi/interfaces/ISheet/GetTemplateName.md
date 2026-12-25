---
type: method
interface: ISheet
member: GetTemplateName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# ISheet.GetTemplateName

Gets the name of the template used by this sheet.

## Signature

```csharp
System.String GetTemplateName()
```

## Return Value

Template path name

## Remarks

To ensure a correct return value, open the document in edit mode.

If the sheet does not use a template, i.e., uses a custom layout, this method returns "*.drt".

## Examples

- [Get Name of Drawing Sheet Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Name_and_Properties_of_Drawing_Sheet_Template_Example_VB.htm)
- [Modify and Reload Sheet Format Template (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_and_Reload_Sheet_Format_Template_Example_CSharp.htm)
- [Modify and Reload Sheet Format Template (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_and_Reload_Sheet_Format_Template_Example_VBNET.htm)
- [Modify and Reload Sheet Format Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_and_Reload_Sheet_Format_Template_Example_VB.htm)

## See Also

- `ISheet.GetTemplateSketch`
- `ISheet.SetTemplateName`
- `ISheet.GetProperties`
- `ISheet.IGetProperties`
- `ISheet.SetProperties`
