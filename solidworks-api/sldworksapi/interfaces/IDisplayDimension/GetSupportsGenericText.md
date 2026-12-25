---
type: method
interface: IDisplayDimension
member: GetSupportsGenericText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP4
categories: [dimensions]
---

# IDisplayDimension.GetSupportsGenericText

Gets whether the display dimension was created in SOLIDWORKS 2011 or later, which, if so, indicates that the display dimension is generic text.

## Signature

```csharp
System.Boolean GetSupportsGenericText()
```

## Return Value

True if the display dimension was created in SOLIDWORKS 2011 or later and is generic text, false if the display dimension was created in an earlier release of SOLIDWORKS and is dimension text

## Availability

SOLIDWORKS 2011 SP4, Revision 19.4

## Examples

- [Get SOLIDWORKS Version of Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_SOLIDWORKS_Version_of_Display_Dimension_Example_CSharp.htm)
- [Get SOLIDWORKS Version of Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_SOLIDWORKS_Version_of_Display_Dimension_Example_VBNET.htm)
- [Get SOLIDWORKS Version of Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_SOLIDWORKS_Version_of_Display_Dimension_Example_VB.htm)
