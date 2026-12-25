---
type: method
interface: ISheet
member: SetTemplateName
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# ISheet.SetTemplateName

Sets the template name for the sheet format.

## Signature

```csharp
void SetTemplateName(System.String NameIn)
```

## Parameters

- `NameIn` (System.String): Path name of the sheet format template

## Remarks

If you want to use:
- a custom template name, before calling this method, call ISheet::SetProperties and specify swDwgTemplates_e.swDwgTemplateCustom for the Templ parameter.
- one of the standard templates provided by SOLIDWORKS, then there is no need to call ISheet::SetTemplateName. Instead, call ISheet::SetProperties and specify the appropriate enumerator for the Templ parameter.

## Examples

- [Get and Set Whether to Hide Cutting Line Shoulders (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Whether_to_Hide_Cutting_Line_Shoulders_Example_CSharp.htm)
- [Get and Set Whether to Hide Cutting Line Shoulders (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Whether_to_Hide_Cutting_Line_Shoulders_Example_VBNET.htm)
- [Get and Set Whether to Hide Cutting Line Shoulders (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Whether_to_Hide_Cutting_Line_Shoulders_Example_VB.htm)

## See Also

- `ISheet.GetTemplateName`
- `ISheet.GetTemplateSketch`
- `ISheet.GetProperties`
- `ISheet.IGetProperties`
