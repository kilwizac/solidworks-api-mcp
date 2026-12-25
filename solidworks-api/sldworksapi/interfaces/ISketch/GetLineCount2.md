---
type: method
interface: ISketch
member: GetLineCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [sketches]
---

# ISketch.GetLineCount2

Gets the number of lines in the sketch with an option to exclude or include crosshatch lines.

## Signature

```csharp
System.Int32 GetLineCount2(System.Int16 CrossHatchOption)
```

## Parameters

- `CrossHatchOption` (System.Int16): Crosshatch option as defined in swCrossHatchFilter_e

## Return Value

Number of lines

## Remarks

Call this method before calling ISketch::IGetLines2 to determine the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Lines in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Lines_in_Sketch_Example_VB.htm)
- [Get Polylines Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Polylines_Information_Example_VB.htm)
