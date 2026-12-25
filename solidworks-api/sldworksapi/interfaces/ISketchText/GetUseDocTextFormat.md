---
type: method
interface: ISketchText
member: GetUseDocTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [sketches]
---

# ISketchText.GetUseDocTextFormat

Gets whether default model text format is in use in this sketch text.

## Signature

```csharp
System.Boolean GetUseDocTextFormat()
```

## Return Value

True if the default model text format is used, false if not

## Remarks

To change the text format of an existing sketch text, get the ITextFormat object using ISketchText::GetTextFormat or ISketchText::IGetTextFormat, next use the ITextFormat APIs to set the text format properties to what you want the sketch text to look like. Then, use ISketchText::SetTextFormat or ISketchText::ISetTextFormat to change how the sketch text looks. To make the sketch text use the default model text format, use ISketchText::SetTextFormat and ISketchText::ISetTextFormat with the UseDoc argument set to True.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get All Elements of Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Elements_of_Sketch_Example_VB.htm)

## See Also

- `ISketchText.Text`
