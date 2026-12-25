---
type: method
interface: IModelDocExtension
member: GetTemplateSheetMetal
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [core, ui]
---

# IModelDocExtension.GetTemplateSheetMetal

Gets the sheet metal folder feature from this sheet metal model created in SOLIDWORKS 2013 or later.

## Signature

```csharp
System.Object GetTemplateSheetMetal()
```

## Return Value

IFeature; Null if this model was created with SOLIDWORKS 2012 or earlier

## Remarks

This method works only on sheet metal models created with SOLIDWORKS 2013 or later. To obtain sheet metal feature data for earlier models, follow the examples of ISheetMetalFeatureData.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Get Sheet Metal Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Template_Sheet_Metal_Feature_Data_Example_VB.htm)
- [Get Sheet Metal Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Template_Sheet_Metal_Feature_Data_Example_VBNET.htm)
- [Get Sheet Metal Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Template_Sheet_Metal_Feature_Data_Example_CSharp.htm)
