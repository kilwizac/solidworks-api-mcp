---
type: property
interface: IMassProperty2
member: IncludeHiddenBodiesOrComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# IMassProperty2.IncludeHiddenBodiesOrComponents

Gets or sets whether to include the mass properties of hidden bodies/components.

## Signature

```csharp
System.Boolean IncludeHiddenBodiesOrComponents {get; set;}
```

## Return Value

True to include the mass properties of hidden bodies/components, false to not

## Remarks

After setting this property to true, be sure to call IMassProperty2::Recalculate before using the IMassProperty2 properties.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassProperty2.SelectedItems`
