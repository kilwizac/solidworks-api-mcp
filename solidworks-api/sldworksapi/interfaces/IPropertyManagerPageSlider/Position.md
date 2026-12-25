---
type: property
interface: IPropertyManagerPageSlider
member: Position
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageSlider.Position

Gets or sets the current position of the slider.

## Signature

```csharp
System.Int32 Position {get; set;}
```

## Return Value

Current position of slider

## Remarks

Position must be a value within the specified range. To get the range, use IPropertyManagerPageSlider::GetRange; to set the range, use IPropertyManagerPageSlider::SetRange.

If you do not set the initial position of a slider, then the value defaults to a position of 5.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Set Up PropertyManager Page Slider Control (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Up_PropertyManager_Page_Slider_Control_Example_CPlusPlus_COM.htm)
