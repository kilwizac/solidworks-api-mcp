---
type: method
interface: IDrSection
member: EnumExcludedComponents2
returns: EnumComponents2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [drawings]
---

# IDrSection.EnumExcludedComponents2

Gets all of the assembly components that are excluded from this section view.

## Signature

```csharp
EnumComponents2 EnumExcludedComponents2()
```

## Return Value

Pointer to the IEnumComponents2 object

## Remarks

The ability to exclude components applies only to assembly section views. This method returns NULL for section views of parts.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDrSection.GetExcludedComponents`
