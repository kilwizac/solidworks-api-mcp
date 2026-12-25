---
type: method
interface: IUserProgressBar
member: UpdateProgress
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IUserProgressBar.UpdateProgress

Increments the progress indicator.

## Signature

```csharp
System.Int32 UpdateProgress(System.Int32 Position)
```

## Parameters

- `Position` (System.Int32): New position of the progress indicator

## Return Value

Status of progress indicator update as defined in swUpdateProgressError_e

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IUserProgressBar](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IUserProgressBar.html)
