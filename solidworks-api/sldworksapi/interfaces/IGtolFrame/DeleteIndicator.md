---
type: method
interface: IGtolFrame
member: DeleteIndicator
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtolFrame.DeleteIndicator

Deletes the tolerance indicator at the specified Gtol frame indicator index.

## Signature

```csharp
System.Boolean DeleteIndicator(System.Int32 IndicatorIndex)
```

## Parameters

- `IndicatorIndex` (System.Int32): One-based index of tolerance indicator to delete from the frame

## Return Value

True if tolerance indicator successfully deleted, false if not

## Remarks

Before calling this method, use IGtolFrame:GetIndicatorCount to determine IndicatorIndex.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)
