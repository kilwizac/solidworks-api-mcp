---
type: method
interface: ISldWorks
member: InstallQuickTipGuide
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.InstallQuickTipGuide

Implements your add-in's copy of the Quick Tips.

## Signature

```csharp
void InstallQuickTipGuide(System.Object PInterface)
```

## Parameters

- `PInterface` (System.Object): Your add-in's copy of the Quick Tips

## Remarks

The name of your add-in's Quick Tips is added to the SOLIDWORKS Help menu. See ISwQuickTip::MenuName for details.

See Quick Tips and Bubble ToopTips for for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISldWorks.RefreshQuickTipWindow`
- `ISldWorks.UnInstallQuickTipGuide`
