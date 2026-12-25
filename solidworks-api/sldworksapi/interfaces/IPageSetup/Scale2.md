---
type: property
interface: IPageSetup
member: Scale2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
readonly: false
---

# IPageSetup.Scale2

Gets or sets the scale for printing the page.

## Signature

```csharp
System.Double Scale2 {get; set;}
```

## Return Value

Print scale factor from 1% to 1000%

## Remarks

This value is only used when IPageSetup::ScaleToFit is set to false.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
