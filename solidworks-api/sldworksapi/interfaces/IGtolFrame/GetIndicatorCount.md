---
type: method
interface: IGtolFrame
member: GetIndicatorCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtolFrame.GetIndicatorCount

Gets the number of indicators in this Gtol frame.

## Signature

```csharp
System.Int32 GetIndicatorCount()
```

## Return Value

Number of indicators in this Gtol frame

## Remarks

Use this method to determine IndicatorIndex parameters before calling:
- IGtolFrame::DeleteIndicator
- IGtolFrame::GetIndicator
- IGtolFrame::SetIndicator

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the IGtolFrame examples.
