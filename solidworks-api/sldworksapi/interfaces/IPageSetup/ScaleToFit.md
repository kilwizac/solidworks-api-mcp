---
type: property
interface: IPageSetup
member: ScaleToFit
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
readonly: false
---

# IPageSetup.ScaleToFit

Enables or disables scaling the page to fit the printer.

## Signature

```csharp
System.Boolean ScaleToFit {get; set;}
```

## Return Value

True to scale page to fit the printer, false to not

## Remarks

If this property is false, then you can use IPageSetup::Scale2 to set the scaling factor.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
