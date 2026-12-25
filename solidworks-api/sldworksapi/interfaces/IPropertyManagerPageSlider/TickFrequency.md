---
type: property
interface: IPropertyManagerPageSlider
member: TickFrequency
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageSlider.TickFrequency

Gets or sets the frequency of tick marks on a slider.

## Signature

```csharp
System.Int32 TickFrequency {get; set;}
```

## Return Value

Frequency of tick marks on slider

## Remarks

If you set the frequency to 1, then a tick mark appears on every increment in the range. A value of 10 means that a tick mark appears every 10 increments in the range. If you do not set a frequency, then the frequency of tick marks default to 1.

IPropertyManagerPageSlider::Style must be set to swPropMgrPageSliderStyle_AutoTicks to set IPropertyManagerPageSlider::TickFrequency.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
