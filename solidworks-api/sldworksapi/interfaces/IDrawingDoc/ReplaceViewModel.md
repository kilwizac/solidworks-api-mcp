---
type: method
interface: IDrawingDoc
member: ReplaceViewModel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ReplaceViewModel

Replaces the specified instances of a model in the specified drawing views.

## Signature

```csharp
System.Boolean ReplaceViewModel(System.String NewModelPathName, System.Object Views, System.Object Instances)
```

## Parameters

- `NewModelPathName` (System.String): Full path and filename of the replacement model
- `Views` (System.Object): Array of IViews in which to replace the model
- `Instances` (System.Object): Array of IComponent2s that are specific instances of the model to replace in the drawing

## Return Value

True if the model is replaced, false if not

## Remarks

This method corresponds to Tools > Replace Model.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Replace View Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_View_Model_Example_CSharp.htm)
- [Replace View Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_View_Model_Example_VBNET.htm)
- [Replace View Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_View_Model_Example_VB.htm)

## See Also

- `IDrawingDoc.InsertModelInPredefinedView`
