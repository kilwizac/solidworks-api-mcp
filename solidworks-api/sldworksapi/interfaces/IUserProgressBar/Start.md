---
type: method
interface: IUserProgressBar
member: Start
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IUserProgressBar.Start

Sets the range of the progress indicator display and shows it on the SOLIDWORKS status bar.

## Signature

```csharp
System.Boolean Start(System.Int32 LowerBound, System.Int32 UpperBound, System.String ProgressBarTitle)
```

## Parameters

- `LowerBound` (System.Int32): Lower bound of range
- `UpperBound` (System.Int32): Upper bound of range
- `ProgressBarTitle` (System.String): Title of progress indicator to show in status bar

## Return Value

True if progress indicator successfully started, false if not

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IUserProgressBar](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IUserProgressBar.html)
