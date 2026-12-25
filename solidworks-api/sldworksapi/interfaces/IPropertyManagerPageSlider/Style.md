---
type: property
interface: IPropertyManagerPageSlider
member: Style
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageSlider.Style

Gets or sets the display properties of a slider control.

## Signature

```csharp
System.Int32 Style {get; set;}
```

## Return Value

Display properties of slider control as defined in swPropMgrPageSliderStyle_e

## Remarks

If you do not set the any display properties, then the value is set to 0, which means:
- Slider is horizontal.
- Slider has not ticks.
- Your application is only notified when the user is done dragging the slider to move it.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Set Up PropertyManager Page Slider Control (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Up_PropertyManager_Page_Slider_Control_Example_CPlusPlus_COM.htm)
