---
type: method
interface: ISldWorks
member: RefreshQuickTipWindow
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.RefreshQuickTipWindow

Tells the SOLIDWORKS Design application that your add-in's state has changed and triggers a query for the current URL page.

## Signature

```csharp
void RefreshQuickTipWindow()
```

## Remarks

See Quick Tips and Bubble ToopTips for for details.

## Availability

SOLIDWORKS 2005 FCS, Revision number 13.0

## See Also

- `ISldWorks.InstallQuickTipGuide`
- `ISldWorks.UnInstallQuickTipGuide`
