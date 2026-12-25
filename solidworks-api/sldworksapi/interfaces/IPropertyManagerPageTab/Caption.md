---
type: property
interface: IPropertyManagerPageTab
member: Caption
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageTab.Caption

Gets or sets the caption for this tab.

## Signature

```csharp
System.String Caption {get; set;}
```

## Return Value

Text for tab caption

## Remarks

You can reset a tab caption regardless if the PropertyManager page is displayed or hidden.

Use IPropertyManagerPage2::AddTab to add any number of tabs to your PropertyManager page.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
