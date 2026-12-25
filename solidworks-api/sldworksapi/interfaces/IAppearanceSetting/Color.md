---
type: property
interface: IAppearanceSetting
member: Color
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: false
---

# IAppearanceSetting.Color

Gets or sets the color.

## Signature

```csharp
System.Int32 Color {get; set;}
```

## Return Value

Color value (see Remarks)

## Remarks

color_value = MAX(MIN(red_rgb_value,255),0) + MAX(MIN(green_rgb_value,255),0)*16*16 + MAX(MIN(blue_rgb_value,255),0)*16*16*16*16

See SOLIDWORKS Help for more information about appearances.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Change Color of Component in Specific Display State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_CSharp.htm)
- [Change Color of Component in Specific Display State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VBNET.htm)
- [Change Color of Component in Specific Display State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Color_of_Component_in_Specific_Display_State_Example_VB.htm)
