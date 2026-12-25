---
type: property
interface: ISketchText
member: Text
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [sketches]
readonly: false
---

# ISketchText.Text

Gets or sets the text that makes up this sketch text.

## Signature

```csharp
System.String Text {get; set;}
```

## Return Value

Text that makes up this sketch text

## Remarks

To set the text format, you must be editing the sketch. See IModelDoc2::EditSketch or ISketchManager::InsertSketch. You can only change text in visible documents.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get All Elements of Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Elements_of_Sketch_Example_VB.htm)
- [Get Sketch Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Entities_Example_VB.htm)
- [Replace Sketch Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Text_Example_VB.htm)

## See Also

- `ISketchText.GetTextFormat`
- `ISketchText.GetUseDocTextFormat`
- `ISketchText.IGetTextFormat`
- `ISketchText.ISetTextFormat`
- `ISketchText.SetTextFormat`
