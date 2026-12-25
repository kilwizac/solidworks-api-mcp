---
type: property
interface: IDimensionTolerance
member: ShowParenthesis
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
readonly: false
---

# IDimensionTolerance.ShowParenthesis

Indicates whether to show parentheses around linear tolerance dimensions.

## Signature

```csharp
System.Boolean ShowParenthesis {get; set;}
```

## Return Value

True to show parentheses around linear tolerance dimensions, false to not

## Remarks

This property supports bilateral, symmetric, or fit-with-tolerance types only.

In SOLIDWORKS 2016 and later, use ICalloutVariable::ShowParenthesis to set whether to show parentheses in a hole's display dimension with multiple values in a callout. Calling IDimensionTolerance::ShowParenthesis to set whether to show parentheses in a hole's display dimension with multiple values in a callout does not override ICalloutVariable::ShowParenthesis' setting.

To see the effects of changing this property, use IModelDoc2::GraphicsRedraw2.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ICalloutVariable.ShowParenthesis`
