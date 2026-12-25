---
type: method
interface: IDisplayDimension
member: GetOverride
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDisplayDimension.GetOverride

Gets whether to display the actual dimension value or to override it with another value.

## Signature

```csharp
System.Boolean GetOverride()
```

## Return Value

True to display the override value, false to display the actual dimension value

## Remarks

Use IDisplayDimension::GetOverrideValue to get the override value.

Use IDisplayDimension::SetOverride to set whether to override the actual dimension value with another value and, if so, that value.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
