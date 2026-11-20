default:
	@just --list

run year day:
	@node --import ./setup.ts ./{{year}}/src/{{day}}.ts

test year day="all":
	@node --import ./setup.ts --test ./{{year}}/src/{{ if day != "all" { (day + ".ts") } else { "*" } }}
