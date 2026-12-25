---
type: property
interface: ISFSymbol
member: GOSTDefaultSymbol
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
readonly: false
---

# ISFSymbol.GOSTDefaultSymbol

Gets whether the GOST Add default symbol option is set.

## Signature

```csharp
System.Boolean GOSTDefaultSymbol {get; set;}
```

## Return Value

True if the GOST Add default symbol option is set, false if it is not

## Remarks

ISFSymbol::GOSTNotation must be True to set this property.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
